
const express = require('express')
const app = express()
const port = 3000

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello from the backend!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

app.get('/about', (req, res) => {
  res.send('This is the about page of the backend server.')
})

app.get('/api/users', (req, res) => {
  res.json([
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" }
])
})


app.post('/api/login', (req, res) => {
  if ((req.body.email="Bouba@gmail.com") &&(req.body.password="1234"))

    {  res.json([{"message": "Login successful"}])} 

  else{  res.json([{"message": "Try again"}])} 
})


const user = {
  email: "admin@test.com",
  password: "admin123"
}
app.post('/api/login', (req, res) => {
  if ((req.body.email==="Bouba@gmail.com") &&(req.body.password==="1234"))

    {  res.json([{"message": "200 OK"}])} 

  else{  res.status(401).json([{"message": "401 Unauthorized"}])} 
})


