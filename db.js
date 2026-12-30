const { MongoClient } = require('mongodb');

const uri = 'mongodb://127.0.0.1:27017';
const dbName = 'studentDB';

async function setupDatabase() {
  const client = new MongoClient(uri);

  try {
    await client.connect();
    console.log('Connected successfully to MongoDB!');

    const db = client.db(dbName);
    const studentsCollection = db.collection('students');

    const result = await studentsCollection.insertOne({
      name: 'Raj Yadav',
      rollNo: '2500321540225',
      branch: 'CSE-DS',
      createdAt: new Date()
    });

    console.log('Inserted document ID:', result.insertedId);

    const allStudents = await studentsCollection.find({}).toArray();
    console.log('Students in studentDB:', allStudents);
  } catch (error) {
    console.error('MongoDB error:', error);
  } finally {
    await client.close();
  }
}

setupDatabase();