const mongoose = require('mongoose')

if (process.argv.length < 3) {
  console.log('give password as argument')
  process.exit(1)
}

const len = process.argv.length
const password = process.argv[2]

const url = `mongodb+srv://joshmathew2022_db_user:${password}@cluster0.gs6wuvo.mongodb.net/phonebookApp?appName=Cluster0`

mongoose.set('strictQuery',false)

mongoose.connect(url, { family: 4 })

const personSchema = new mongoose.Schema({
  name: String,
  number: String,
})

const Person = mongoose.model('Person', personSchema)

if(len==5){
    const name = process.argv[3]
    const number = process.argv[4]
    const person = new Person({
        name: name,
        number: number
    })
    person.save().then(result=>{
        console.log(`added ${name} number ${number} to phonebook`)
        mongoose.connection.close()
    }
    )
}
else if(len==3){
    Person.find({}).then(result =>{
        result.forEach(person =>{
            console.log(person)
        })
        mongoose.connection.close()
    })
}