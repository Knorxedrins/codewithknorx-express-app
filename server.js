const express = require('express')
const app =express()
const nodemailer = require('nodemailer')
require('dotenv').config()
const bodyParser = require('body-parser')
const cors = require('cors')

app.use(bodyParser.json())

app.use(cors())


const PORT =process.env.PORT || 8000

const transporter = nodemailer.createTransport({
    service:'Gmail',
    auth:{
        user:process.env.EMAIL,
        pass:process.env.PASSWORD
    }
})
app.get('/',(req,res)=>{
    res.send('Email sending server is running')
})

app.post('/send-email',(req,res)=>{
    const {name,email,phone,message} = req.body
  if(!name || !email || !phone || !message) {
    return res.status(400).json({ error: 'All fields are required' });
  }
    const mailOptions = {
        from:email,
        to:process.env.EMAIL,
        subject:`New message from ${name}`,
        text:`Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nMessage: ${message}`
    }

    transporter.sendMail(mailOptions,(error,info)=>{
        if(error){
            console.log(error)
            return res.status(500).json({error:'Failed to send email'})
        }else{
            console.log('Email sent:'+info.response)
            return res.status(200).json({message:'Email sent successfully'})
        }
    })

})

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`)
})




