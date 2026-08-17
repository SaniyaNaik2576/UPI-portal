const express = require('express')
const app = express()

app.use(express.json())

let reports = []

app.post('/report', (request, response) => {
    let upiId = request.body.upiId
    let amount = request.body.amount
    let description = request.body.description

    if (!upiId) {
        return response.send("no upi id")
    }

    if (!amount) {
        return response.send("no amount")
    }

    reports.push({
        upiId: upiId,
        amount: amount,
        description: description,
        status: "pending"
    })

    return response.send("report registered")
})

app.post('/report/view', (request, response) => {
    let upiId = request.body.upiId

    let report = reports.find(r => r.upiId == upiId)

    if (!report) {
        return response.send("no report found")
    }

    return response.json({
        upiId: report.upiId,
        amount: report.amount,
        description: report.description,
        status: report.status
    })
})

app.post('/report/status', (request, response) => {
    let upiId = request.body.upiId
    let status = request.body.status

    let report = reports.find(r => r.upiId == upiId)

    if (!report) {
        return response.send("no report found")
    }

    report.status = status
    return response.send("status updated successfully")
})

app.listen(4000, () => {
    console.log('Server started')
})