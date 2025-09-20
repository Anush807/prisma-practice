import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
async function insertOne(email, password, firstName, lastName) {
    const response = await prisma.user.create({
        data: {
            email: email,
            password: password,
            firstName: firstName,
            lastName: lastName
        },
        select: {
            id: true,
            email: true
        }
    });
    console.log(response);
}
async function deleteOne(email) {
    await prisma.user.delete({
        where: {
            email: email
        }
    });
}
insertOne("anush@a.com", "aaaaaa", "bbbbb", "cccc");
// deleteOne("anush@a.com");
//# sourceMappingURL=index.js.map