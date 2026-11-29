const sequelize = require("../utils/db");
const createExpenseTable = require("../models/expense");
const user = require("../models/user");
const DownloadedFile = require('../models/downlodeFilesHistory');
const AWS = require("aws-sdk");
const {predictCatagory} = require('../services/genAi');

const addExpense = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const { amount, description, category } = req.body;

    await createExpenseTable.create(
      {
        amount: amount,
        description: description,
        category: category,
        userId: req.user.userId
      },
      { transaction: t }
    );

    const currentUser = await user.findByPk(req.user.userId, { transaction: t });
    const updateTotal = Number(currentUser.totalExpense) + Number(amount);

    await currentUser.update(
      { totalExpense: updateTotal },
      { transaction: t }
    );

    await t.commit();
    res.status(201).json("Amount Added Successfully");
  } catch (error) {
    await t.rollback();
    console.error(error);
    res.status(500).json("Unabel To add");
  }
};

const getAllExpense = async (req, res) => {
  try {
    const page = Number(req.query.page)||1;
    const limit = Number(req.query.limit) || 10 ;
    const offset =(page-1)*limit;

    const {count,rows} = await createExpenseTable.findAndCountAll({
      where: { userId: req.user.userId },
      limit:limit,
      offset:offset,
      order:[['id','DESC']]
    });
    res.status(200).json({
      expenses:rows,
      currentPage:page,
      hasNextPage: limit * page < count,
      nextPage: page + 1,
      hasPreviousPage: page > 1,
      previousPage: page - 1,
      lastPage: Math.ceil(count / limit)
    });
  } catch (error) {
    res.status(500).json("Unabel to Fetch Expense");
  }
};

const editExpense = async (req, res) => {
  try {
    const { id } = req.params;
    const { amount, description, category } = req.body;
    const [changeExpense] = await createExpenseTable.update(
      { amount, description, category },
      {
        where: {
          id: id,
          userId: req.user.userId
        }
      }
    );
    if (changeExpense === 0) {
      return res.status(404).json("Expense Not Found");
    }
    res.status(201).json("Expense Edit Successfully");
  } catch (error) {
    console.log(error);
    res.status(500).json("Unabel to Edit");
  }
};

const deleteExpense = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const { id } = req.params;

    const expenseToDelete = await createExpenseTable.findOne({
      where: {
        id: id,
        userId: req.user.userId
      },
      transaction: t
    });

    if (!expenseToDelete) {
      await t.rollback();
      return res.status(404).json("Unable to Delete");
    }

    const currentUser = await user.findByPk(req.user.userId, { transaction: t });
    const updateTotal = Number(currentUser.totalExpense) - Number(expenseToDelete.amount);

    await expenseToDelete.destroy({ transaction: t });
    await currentUser.update(
      { totalExpense: updateTotal },
      { transaction: t }
    );

    await t.commit();
    res.status(200).json("Expense Deleted Successfully");
  } catch (error) {
    await t.rollback();
    console.error(error);
    res.status(500).json(error);
  }
};

function uploadToS3(data, filename) {
    const s3bucket = new AWS.S3({
        accessKeyId: process.env.IAM_USER_KEY,
        secretAccessKey: process.env.IAM_USER_SECRET,
        region: process.env.AWS_REGION
    });

    const params = {
        Bucket: process.env.BUCKET_NAME,
        Key: filename,
        Body: data,
        ACL: 'public-read'
    };

    return new Promise((resolve, reject) => {
        s3bucket.upload(params, (err, s3response) => {
            if (err) {
                console.log('Something went wrong', err);
                reject(err);
            } else {
                console.log('Success', s3response);
                resolve(s3response.Location);
            }
        });
    });
}

const dowlodeExpense = async (req, res) => {
  console.log(" hii this is downlode")
  
  try {
    const expenses = await createExpenseTable.findAll({
      where: { userId: req.user.userId }
    });
    const stringiFiedExpenses = JSON.stringify(expenses);
    const fileName = `Expense${req.user.userId}/${new Date().toISOString()}.txt`;
    const fileUrl = await uploadToS3(stringiFiedExpenses , fileName);
     
    await DownloadedFile.create({
      fileUrl: fileUrl,
      userId: req.user.userId
    });

    
    console.log("Fetched Expenses for S3:", expenses);
    res.status(200).json({fileUrl,success:true});
  } catch (error) {
    console.error("Download Error:", error);
    res.status(500).json({ message: "Failed to fetch expenses" });
  }
};


const getDownloadHistory = async (req, res) => {
  try {
    const history = await DownloadedFile.findAll({
      where: { userId: req.user.userId },
      order: [['createdAt', 'DESC']]
    });
    res.status(200).json(history);
  } catch (error) {
    console.error("Download History Error:", error);
    res.status(500).json({ message: "Failed to fetch download history" });
  }
};
     
const suggestCategory = async (req,res) => {
  try {
    const {description} = req.body
    if(!description || description.trim().length < 3){
        res.status(400).json('Description is not sufficient');
    }
      const category =  await predictCatagory(description)
      res.status(200).json({category})
    

} catch (error) {
  console.error("EXACT AI CONTROLLER ERROR:", error);
  res.status(500).json({ message: error.message });
}
}

module.exports = {
  addExpense,
  getAllExpense,
  editExpense,
  deleteExpense,
  suggestCategory,
  dowlodeExpense,
  getDownloadHistory
};
