# grpc
This is sample project of gRPC how one server call to another server method with RPC.

Customer proto has service methods list and Message define the which type of request will accept and which type response will return via gRPC between two servers.

This application has basic CRUD operation with client express JS API call and data set is hard code on server.

Simple Operations:-
1. GetAll = Get all the records of customer
2. Get = Get specific customer detail via customer id
3. Insert = Insert new customer in list
4. Update = Update customer information basis of customer id
5. Remove = Remove customer data via customer id

I have setup required dependencies in the sample application you don't need to do any environment setup for it.

Keep note NodeJS version should be >=22.X to run this application

After download this sample app you just need run below command to run the applications.
npm run server // server will start at 30043 port
npm run client // server will start at 3000 port

APIs:-
1. http://localhost:3000 (Method Get) // will return all the records
2. http://localhost:3000/customer/:id (Method Get) // will return specific record
3. http://localhost:3000/customer (Method POST) // You need to pass {name,age,address} object with content-type application json
4. http://localhost:3000/customer/:id (Method Put) //You need to pass {name,age,address} object with content-type application json with updated details
5. http://localhost:3000/customer/:id (Method DELETE) // You don't need to pass any information this type of method

Note:- Use postman or rest api to validate these api's
