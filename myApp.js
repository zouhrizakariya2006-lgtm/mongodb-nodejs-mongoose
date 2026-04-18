require('dotenv').config();
const mongoose = require('mongoose');

// Connecting to the database
// We use the URI from the .env file. Options are passed to handle deprecation warnings.
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });

// 1. Create a person prototype (Schema)
const personSchema = new mongoose.Schema({
  name: { type: String, required: true }, // name is a required string
  age: Number,                            // age is a number
  favoriteFoods: [String]                 // favoriteFoods is an array of strings
});

// Create the model from the schema
const Person = mongoose.model('Person', personSchema);

// 2. Create and Save a Record of a Model
const createAndSavePerson = (done) => {
  // Create a new instance of the Person model
  const newPerson = new Person({
    name: 'John Doe',
    age: 30,
    favoriteFoods: ['Pizza', 'Burger']
  });

  // Save the instance to the database
  newPerson.save((err, data) => {
    if (err) return console.error(err);
    done(null, data);
  });
};

// 3. Create Many Records with model.create()
const createManyPeople = (arrayOfPeople, done) => {
  // Create multiple instances at once
  Person.create(arrayOfPeople, (err, data) => {
    if (err) return console.error(err);
    done(null, data);
  });
};

// 4. Use model.find() to Search Your Database
const findPeopleByName = (personName, done) => {
  // Find all people matching the given name
  Person.find({ name: personName }, (err, data) => {
    if (err) return console.error(err);
    done(null, data);
  });
};

// 5. Use model.findOne() to Return a Single Matching Document from Your Database
const findOneByFood = (food, done) => {
  // Find one person whose favoriteFoods array contains the given food
  Person.findOne({ favoriteFoods: food }, (err, data) => {
    if (err) return console.error(err);
    done(null, data);
  });
};

// 6. Use model.findById() to Search Your Database By _id
const findPersonById = (personId, done) => {
  // Find a person by their unique _id
  Person.findById(personId, (err, data) => {
    if (err) return console.error(err);
    done(null, data);
  });
};

// 7. Perform Classic Updates by Running Find, Edit, then Save
const findEditThenSave = (personId, done) => {
  const foodToAdd = 'hamburger';
  
  // Find the person by _id
  Person.findById(personId, (err, person) => {
    if (err) return console.error(err);
    
    // Add "hamburger" to their favorite foods
    person.favoriteFoods.push(foodToAdd);
    
    // Save the updated person document
    person.save((err, updatedPerson) => {
      if (err) return console.error(err);
      done(null, updatedPerson);
    });
  });
};

// 8. Perform New Updates on a Document Using model.findOneAndUpdate()
const findAndUpdate = (personName, done) => {
  const ageToSet = 20;

  // Find a person by name and update their age to 20
  // { new: true } returns the updated document rather than the original
  Person.findOneAndUpdate(
    { name: personName },
    { age: ageToSet },
    { new: true },
    (err, updatedDocument) => {
      if (err) return console.error(err);
      done(null, updatedDocument);
    }
  );
};

// 9. Delete One Document Using model.findByIdAndRemove
const removeById = (personId, done) => {
  // Find a person by _id and remove them from the database
  Person.findByIdAndRemove(personId, (err, removedDocument) => {
    if (err) return console.error(err);
    done(null, removedDocument);
  });
};

// 10. Delete Many Documents with model.remove()
const removeManyPeople = (done) => {
  const nameToRemove = 'Mary';

  // Remove all people with the name "Mary"
  // Note: the callback returns a JSON object containing the outcome, not the deleted documents
  Person.remove({ name: nameToRemove }, (err, response) => {
    if (err) return console.error(err);
    done(null, response);
  });
};

// 11. Chain Search Query Helpers to Narrow Search Results
const queryChain = (done) => {
  const foodToSearch = 'burrito';
  
  // Find people who like burritos
  Person.find({ favoriteFoods: foodToSearch })
    .sort({ name: 1 })          // Sort alphabetically by name
    .limit(2)                   // Limit results to 2 documents
    .select({ age: 0 })         // Hide the age field
    .exec((err, data) => {      // Execute the query
      if (err) return console.error(err);
      done(null, data);
    });
};

// Export the functionality
module.exports = {
  Person,
  createAndSavePerson,
  createManyPeople,
  findPeopleByName,
  findOneByFood,
  findPersonById,
  findEditThenSave,
  findAndUpdate,
  removeById,
  removeManyPeople,
  queryChain
};
