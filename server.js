const app = require('./app') // import the app from app.js

// start server running on port 3000
const port = process.env.PORT || 3000

const server = app.listen(port, function() {
    console.log('Express server running on port', port)
})