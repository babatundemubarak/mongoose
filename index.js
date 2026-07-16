// Import required modules
const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load environment variables from .env file
dotenv.config();

// Connect to MongoDB using the URI from .env file
// Using the specified options: useNewUrlParser and useUnifiedTopology
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// Handle connection events
const db = mongoose.connection;
db.on('error', console.error.bind(console, 'connection error:'));
db.once('open', function() {
  console.log('Connected to MongoDB');
});

// ============================================
// PERSON SCHEMA AND MODEL
// ============================================

/**
 * Person Schema Definition
 * - name: string [required]
 * - age: number
 * - favoriteFoods: array of strings
 */
const personSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true  // Name is required as per specification
  },
  age: {
    type: Number  // Age is a number
  },
  favoriteFoods: {
    type: [String]  // Array of strings for favorite foods
  }
});

// Create the Person model from the schema
const Person = mongoose.model('Person', personSchema);

// ============================================
// CREATE AND SAVE A RECORD
// ============================================

/**
 * Creates a single person document and saves it to the database
 * @param {Object} personData - Object containing name, age, and favoriteFoods
 * @param {Function} callback - Callback function with (error, data) signature
 */
function createAndSavePerson(personData, callback) {
  // Create a document instance using the Person constructor
  const person = new Person({
    name: personData.name,
    age: personData.age,
    favoriteFoods: personData.favoriteFoods
  });

  // Save the document to the database using the callback pattern
  person.save(function(err, data) {
    if (err) {
      console.error('Error saving person:', err);
      return callback(err, null);
    }
    console.log('Person saved successfully:', data);
    callback(null, data);
  });
}

// ============================================
// CREATE MANY RECORDS
// ============================================

/**
 * Creates multiple person documents using Model.create()
 * @param {Array} arrayOfPeople - Array of person objects to create
 * @param {Function} callback - Callback function with (error, data) signature
 */
function createManyPeople(arrayOfPeople, callback) {
  // Use Model.create() to create multiple documents at once
  Person.create(arrayOfPeople, function(err, data) {
    if (err) {
      console.error('Error creating people:', err);
      return callback(err, null);
    }
    console.log('People created successfully:', data);
    callback(null, data);
  });
}

// ============================================
// FIND PEOPLE BY NAME
// ============================================

/**
 * Finds all people with a given name
 * @param {string} personName - Name to search for
 * @param {Function} callback - Callback function with (error, data) signature
 */
function findPeopleByName(personName, callback) {
  // Use Model.find() to find all matching documents
  Person.find({ name: personName }, function(err, data) {
    if (err) {
      console.error('Error finding people:', err);
      return callback(err, null);
    }
    console.log('People found:', data);
    callback(null, data);
  });
}

// ============================================
// FIND ONE BY FAVORITE FOOD
// ============================================

/**
 * Finds one person who has a specific food in their favorites
 * @param {string} food - Food to search for in favoriteFoods array
 * @param {Function} callback - Callback function with (error, data) signature
 */
function findOneByFavoriteFood(food, callback) {
  // Use Model.findOne() to find a single matching document
  Person.findOne({ favoriteFoods: food }, function(err, data) {
    if (err) {
      console.error('Error finding person by food:', err);
      return callback(err, null);
    }
    console.log('Person found by favorite food:', data);
    callback(null, data);
  });
}

// ============================================
// FIND BY ID
// ============================================

/**
 * Finds a person by their _id
 * @param {string} personId - The MongoDB ObjectId to search for
 * @param {Function} callback - Callback function with (error, data) signature
 */
function findPersonById(personId, callback) {
  // Use Model.findById() to find a document by its _id
  Person.findById(personId, function(err, data) {
    if (err) {
      console.error('Error finding person by ID:', err);
      return callback(err, null);
    }
    console.log('Person found by ID:', data);
    callback(null, data);
  });
}

// ============================================
// CLASSIC UPDATE (FIND, EDIT, SAVE)
// ============================================

/**
 * Finds a person by _id, adds hamburger to favorites, and saves
 * @param {string} personId - The MongoDB ObjectId to search for
 * @param {Function} callback - Callback function with (error, data) signature
 */
function addHamburgerToFavorites(personId, callback) {
  // Find the person by _id
  Person.findById(personId, function(err, person) {
    if (err) {
      console.error('Error finding person:', err);
      return callback(err, null);
    }
    
    if (!person) {
      console.log('Person not found');
      return callback(null, null);
    }

    // Add "hamburger" to the favoriteFoods array
    person.favoriteFoods.push('hamburger');

    // Mark the field as modified (required for Mixed type arrays)
    // This is needed if the array was defined without explicit type
    person.markModified('favoriteFoods');

    // Save the updated document
    person.save(function(saveErr, savedData) {
      if (saveErr) {
        console.error('Error saving updated person:', saveErr);
        return callback(saveErr, null);
      }
      console.log('Person updated with hamburger:', savedData);
      callback(null, savedData);
    });
  });
}

// ============================================
// FINDONEANDUPDATE (SET AGE TO 20)
// ============================================

/**
 * Finds a person by name and sets their age to 20
 * @param {string} personName - Name to search for
 * @param {Function} callback - Callback function with (error, data) signature
 */
function updateAgeTo20(personName, callback) {
  // Use findOneAndUpdate() with { new: true } to return the updated document
  Person.findOneAndUpdate(
    { name: personName },  // Search criteria
    { age: 20 },          // Update operation
    { new: true },         // Options: return the updated document
    function(err, data) {
      if (err) {
        console.error('Error updating person age:', err);
        return callback(err, null);
      }
      console.log('Person age updated to 20:', data);
      callback(null, data);
    }
  );
}

// ============================================
// DELETE BY ID
// ============================================

/**
 * Deletes a person by their _id
 * @param {string} personId - The MongoDB ObjectId to delete
 * @param {Function} callback - Callback function with (error, data) signature
 */
function deletePersonById(personId, callback) {
  // Use findByIdAndRemove() to delete a document by _id
  Person.findByIdAndRemove(personId, function(err, data) {
    if (err) {
      console.error('Error deleting person:', err);
      return callback(err, null);
    }
    console.log('Person deleted:', data);
    callback(null, data);
  });
}

// ============================================
// DELETE ALL MARYS
// ============================================

/**
 * Deletes all people named "Mary"
 * @param {Function} callback - Callback function with (error, data) signature
 */
function deleteAllMarys(callback) {
  // Use Model.remove() to delete all matching documents
  // Note: remove() returns a JSON object with operation outcome, not the deleted documents
  Person.remove({ name: 'Mary' }, function(err, data) {
    if (err) {
      console.error('Error removing Marys:', err);
      return callback(err, null);
    }
    console.log('All Marys removed. Outcome:', data);
    callback(null, data);
  });
}

// ============================================
// CHAIN QUERY HELPERS
// ============================================

/**
 * Finds people who like burritos, sorts by name, limits to 2, hides age
 * @param {Function} callback - Callback function with (error, data) signature
 */
function findBurritoLoversSorted(callback) {
  // Chain query helpers: find(), sort(), limit(), select(), exec()
  Person.find({ favoriteFoods: 'burrito' })  // Find people who like burritos
    .sort({ name: 1 })                      // Sort by name ascending (1) or descending (-1)
    .limit(2)                               // Limit to 2 documents
    .select('-age')                         // Hide the age field (prefix with -)
    .exec(function(err, data) {
      if (err) {
        console.error('Error in chained query:', err);
        return callback(err, null);
      }
      console.log('Burrito lovers found (sorted, limited, age hidden):', data);
      callback(null, data);
    });
}

// ============================================
// EXPORT FUNCTIONS FOR TESTING
// ============================================
module.exports = {
  createAndSavePerson,
  createManyPeople,
  findPeopleByName,
  findOneByFavoriteFood,
  findPersonById,
  addHamburgerToFavorites,
  updateAgeTo20,
  deletePersonById,
  deleteAllMarys,
  findBurritoLoversSorted
};

// ============================================
// EXAMPLE USAGE (Uncomment to test)
// ============================================
/*
// Example: Create and save a person
createAndSavePerson(
  { name: 'John', age: 30, favoriteFoods: ['pizza', 'burrito'] },
  function(err, data) {
    if (err) return console.error(err);
    console.log('Created person:', data);
  }
);

// Example: Create many people
createManyPeople(
  [
    { name: 'Mary', age: 25, favoriteFoods: ['sushi'] },
    { name: 'Jane', age: 28, favoriteFoods: ['burger', 'fries'] }
  ],
  function(err, data) {
    if (err) return console.error(err);
    console.log('Created people:', data);
  }
);
*/