import {Router} from 'express'
import {v4 as getId} from 'uuid'
const fila = []

const patientRouter = Router()

patientRouter.get('/patients', (req, res)=>{
    res.status(200).json(fila)
})

patientRouter.post('/pacients', (req, res)=>{
    const newPacient = {
        id: getId(), 
        name: req.body.name,
        age: req.body.age,   
        necessity: req.body.need,      
        urgency: req.body.urgency  
    }
    fila.push(newPacient)
})

export default patientRouter