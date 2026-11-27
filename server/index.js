import path from 'node:path';
import { fileURLToPath } from 'node:url';
import uuid4 from "uuid4";
import grpc from '@grpc/grpc-js';
import protoLoader from '@grpc/proto-loader';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROTO_PATH = path.join(__dirname, '..', 'customers.proto');

const protoDefination = protoLoader.loadSync(PROTO_PATH, {
    keepCase: true,
    longs: String,
    enums: String,
    arrays: true
});

const customersProto = grpc.loadPackageDefinition(protoDefination);

const server = new grpc.Server();

const customers = [{
    id: "aklsfja",
    name: "Manish Kumar",
    age: 38,
    address: "Indupuram Colony Mathura"
}, {
    id: "kjhgjsfhg",
    name: "Mohan Das",
    age: 32,
    address: "Goverdhan Mathura"
}]

server.addService(customersProto.CustomerService.service, {
    getAll: (call, callback) => {
        callback(null, {customers})
    },
    get: (call, callback) => {
        const customer = customers.find(n => n.id == call.request.id);
        if(customer) {
            callback(null, customer);
        } else {
            callback({
                code: grpc.status.NOT_FOUND,
                details: "Not Found"
            })
        }
    },
    insert: (call, callback) => {
        const customer = call.request;
        customer.id = uuid4();
        customers.push(customer);
        callback(null, customer);
    },
    update: (call, callback) => {
        const index = customers.findIndex(n => n.id == call.request.id);
        if(index > -1) {
            customers[index] = call.request;
            callback(null, call.request);
        } else {
            callback({
                code: grpc.status.NOT_FOUND,
                details: "Not Found"
            })
        }
    },
    remove: (call, callback) => {
        const index = customers.findIndex(n => n.id == call.request.id);
        if(index > -1) {
            customers.splice(index, 1);
            callback(null);
        } else {
            callback({
                code: grpc.status.NOT_FOUND,
                details: "Not Found"
            })
        }
    }
});

server.bindAsync("127.0.0.1:30043", grpc.ServerCredentials.createInsecure(), (err, port) => {
    if (err) throw err;
    console.log(`gRPC server listening on port ${port}`);
    // no server.start() needed
  });