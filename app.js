import express from 'express'
import pacientRouter from './Pathways/patients.pw.js'

const app = express()
app.use(express.json())
app.use(pacientRouter)

app.listen(3030, ()=>{
    console.log("server inicialized")
})