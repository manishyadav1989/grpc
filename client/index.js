import express from 'express';
import bodyParser from 'body-parser';
import client from './client.js';

const app = new express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended: false}))

// TODO to expose rest call
// which internally call gRPC server function using gRPC
app.get('', (req, res) => {
    client.getAll(null, (err, data) => {
        if(!err) {
            console.log('Get data from gRPC server')
            return res.send(data.customers);
        }
        return res.status(404).send({message:"Data not found!!"})
    })
})

app.get('/customer', (req, res) => {
    client.getAll(null, (err, data) => {
        if(!err) {
            console.log('Get data from gRPC server')
            return res.send(data.customers);
        }
        return res.status(404).send({message:"Data not found!!"})
    })
})

app.get('/customer/:id', (req, res) => {
    client.get({id: req.params.id}, (err, data) => {
        console.log('get customer data based on id')
        if(!err) {
            return res.send(data);
        }
        return res.status(404).send({message:"Data not found!!"})
    })
})

app.post('/customer', (req, res) => {
    const newCustomer = {
        name: req.body.name,
        age: req.body.age,
        address: req.body.address,
    };

    client.insert(newCustomer, (err, data) => {
        if(err) throw err;
         console.log('Customer created successfully!')
        res.send({message: 'Customer created successfully!', data});
    })
})

app.put('/customer/:id', (req, res) => {
    const updateCustomer = {
        id: req.params.id,
        name: req.body.name,
        age: req.body.age,
        address: req.body.address
    };

    client.update(updateCustomer, (err, data) => {
        if(err) throw err;
        console.log('Customer updated successfully!')
        res.send({message: 'Customer updated successfully!', data});
    })
})

app.delete('/customer/:id', (req, res) => {
    client.remove({id: req.params.id}, (err) => {
        if(err) throw err;
        console.log('Customer removed successfully!')
        res.send({message: 'Customer removed successfully!'});
    })
})

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Application is running on port %d", PORT);
})