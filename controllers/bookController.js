const Book=require("../models/Book");
exports.getBooks=async(req,res)=>{
 const page=Number(req.query.page)||1;
 const limit=Number(req.query.limit)||5;
 const query={};
 if(req.query.author) query.author=req.query.author;
 if(req.query.genre) query.genre=req.query.genre;
 const totalBooks=await Book.countDocuments(query);
 const books=await Book.find(query).skip((page-1)*limit).limit(limit);
 res.status(200).json({totalBooks,currentPage:page,totalPages:Math.ceil(totalBooks/limit),books});
};
exports.getBook=async(req,res)=>{
 const book=await Book.findById(req.params.id);
 if(!book) return res.status(404).json({message:"Book not found"});
 res.json(book);
};
exports.createBook=async(req,res)=>{
 const {title,author,price}=req.body;
 if(!title||!author||!price) return res.status(400).json({message:"Title, Author and Price are required"});
 const book=await Book.create(req.body);
 res.status(201).json(book);
};
exports.updateBook=async(req,res)=>{
 const {title,author,price}=req.body;
 if(!title||!author||!price) return res.status(400).json({message:"Title, Author and Price are required"});
 const book=await Book.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true});
 if(!book) return res.status(404).json({message:"Book not found"});
 res.json(book);
};
exports.deleteBook=async(req,res)=>{
 const book=await Book.findByIdAndDelete(req.params.id);
 if(!book) return res.status(404).json({message:"Book not found"});
 res.json({message:"Book deleted successfully"});
};