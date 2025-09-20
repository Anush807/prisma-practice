import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()
async function insertOne(email: string, password: string, firstName: string, lastName: string){
  const response = await prisma.user.create({
        data:{
            email: email,
            password: password,
            firstName: firstName,
            lastName: lastName
        },
        select:{
            id: true,
            email: true
        }
    })
    console.log(response);
   
}

async function deleteOne(email: string){
    await prisma.user.delete({
        where:{
            email: email
        }
    })
}

insertOne("anush@a.com", "aaaaaa", "bbbbb", "cccc");
// deleteOne("anush@a.com");

