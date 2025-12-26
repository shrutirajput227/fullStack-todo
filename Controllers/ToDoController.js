const ToDoModel = require('../Models/ToDoModels'); 

module.exports.getToDo = async (req, res) => {
    const toDo = await ToDoModel.find();
    res.send(toDo);
}

//getting all todos

module.exports.saveToDo = async (req, res) => {

    const { text } = req.body
    
    ToDoModel
    .create({ text })
    .then((data) => {
        console.log("ToDo Added successfully..");
        console.log(data);
        res.send(data);
    })
}
//saving a todo

module.exports.updateToDo = async (req, res) => {
    const { _id, text } = req.body;
    ToDoModel
    .findByIdAndUpdate(_id, { text })
    .then(() => res.send("Updated Successfully"))
    .catch((err) => console.log(err));
}
//updating a todo


module.exports.deleteToDo = async (req, res) => {
    const { _id } = req.body;
    ToDoModel
    .findByIdAndDelete(_id)
    .then(() => res.send("Deleted Successfully"))
    .catch((err) => console.log(err));
}
//deleting a todo