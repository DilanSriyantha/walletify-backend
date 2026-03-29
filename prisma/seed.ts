import { PasswordService } from "src/auth/password.service";
import { PrismaClientService } from "src/prisma-client/prisma-client.service";

const prisma = new PrismaClientService();
const passwordService = new PasswordService();

async function main() {
    const hashedPassword = await passwordService.hashAsync("Lokewinasai123@");
    const user01 = await prisma.user.upsert({
        where: { email: "dilans091@gmail.com" },
        update: {},
        create: {
            email: "dilans091@gmail.com",
            name: "Dilan Sriyantha Thudugala",
            password: hashedPassword
        }
    });

    const hashed2 = await passwordService.hashAsync("1234");
    const user02 = await prisma.user.create({
        data: {
            email: "t01@example.com",
            name: "Test_01",
            password: hashed2
        }
    });
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });