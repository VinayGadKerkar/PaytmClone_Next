import { getServerSession } from "next-auth"
import { authOptions } from "../../lib/route"
import prisma from "@repo/db/client";
import { P2PTransaction } from "../../../components/P2PTransactions";



async function getTransactions() {
    const session = await getServerSession(authOptions);
    const curUser = session?.user?.id;
    const transactions = await prisma.p2PTransaction.findMany({
        where: {
            OR: [
                {
                    from: Number(curUser)
                },
                {
                    to: Number(curUser)
                }
            ]
        }
    })
    

    return transactions.map(t => ({
        time: t.startTime,
        amount: t.amount,
        to: t.to,
        from: t.from,
        sender: t.sender,
        receiver: t.receiver
    }))
}

export default async function () {
    const allTransactions = await getTransactions();
    return (<div className="h-full w-full p-2">
                <div >
                      <P2PTransaction transactions={allTransactions} />
                </div>
           </div>
    )

}