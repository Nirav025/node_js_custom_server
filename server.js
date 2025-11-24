const http = require('http');
const port = 5000;

const fs = require('fs')
const path = require('path')



const server = http.createServer((req, res) => {


    switch (req.url) {

        case '/':
            fs.readFile('./src/index.html', (err, content) => {
                if (err) console.log(err)
                else res.end(content)
            })
            break;


        case '/form':
            fs.readFile('./src/form.html', (err, content) => {
                if (err) console.log(err)
                else res.end(content)
            })
            break;

        case '/about':

            const aboutpath = path.join(__dirname, 'src/about.html')
            fs.readFile(aboutpath, (err, content) => {
                if (err) console.log(err)
                else res.end(content)
            })
            break;


        default:
            res.end("<h1>Page not found....</h1>")
    }

})


server.listen(port, () => console.log(`server listen on port number http://localhost:${port}`))