const express = require('express')
var morgan = require('morgan')
const cors = require('cors')

morgan.token('body', (request) => JSON.stringify(request.body))

const app = express()

app.use(cors())
app.use(express.json())
app.use(morgan(':method :url :status :res[content-length] - :response-time ms :body'))
app.use(express.static('dist'))

let persons = [
    { 
      "id": "1",
      "name": "Arto Hellas", 
      "number": "040-123456"
    },
    { 
      "id": "2",
      "name": "Ada Lovelace", 
      "number": "39-44-5323523"
    },
    { 
      "id": "3",
      "name": "Dan Abramov", 
      "number": "12-43-234345"
    },
    { 
      "id": "4",
      "name": "Mary Poppendieck", 
      "number": "39-23-6423122"
    }
]

app.get('/api/persons',(request,response) =>{
    response.json(persons)
})

app.get('/api/persons/:id', (request, response) => {
    const id = request.params.id
    const person = persons.find(person => person.id ===id)
    if(person){
        response.json(person)
    } else{
        response.status(404).end()
    }
})

app.get('/info',(request,response) =>{
    const now = new Date();
    const currentDateTime = now.toLocaleString(); 
    response.send(`<h1>Phonebook has info for ${persons.length} People </h1><div> ${currentDateTime}</div>`)
})

app.delete('/api/persons/:id', (request,response) => {
    const id = request.params.id
    persons = persons.filter(person => person.id != id)
    response.status(204).end()
})

app.post('/api/persons', (request,response) => {
    const person = request.body
    const randomId = Math.floor(Math.random()*100)
    if(!person.name || !person.number){
        return response.status(400).json({
            error: 'missing name or number'
        })
    }
    if(persons.some(p => p.name ===person.name)){
        return response.status(400).json({
            error: 'name must be unique'
        })
    }
    person.id = randomId
    persons = persons.concat(person)
    response.json(person)
})

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})