const express = require('express')
const cors = require('cors')

const app = express()

app.use(cors())
app.use(express.json())

let reports = []

// POST /report
app.post('/report', (request, response) => {
    let { upiId, amount, description } = request.body

    if (!upiId) return response.send("no upi id")
    if (!amount) return response.send("no amount")

    reports.push({
        upiId,
        amount,
        description,
        status: "pending"
    })

    return response.send("report registered")
})

// POST /report/view
app.post('/report/view', (request, response) => {
    let { upiId } = request.body

    let report = reports.find(r => r.upiId === upiId)

    if (!report) return response.send("no report found")

    return response.json(report)
})

// POST /report/status
app.post('/report/status', (request, response) => {
    let { upiId, status } = request.body

    let report = reports.find(r => r.upiId === upiId)

    if (!report) return response.send("no report found")

    report.status = status
    return response.send("status updated successfully")
})

app.listen(5000, () => {
    console.log('Server running on http://localhost:5000')
})