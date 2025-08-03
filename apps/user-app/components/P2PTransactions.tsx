import { Card } from "@repo/ui/card"
import { getServerSession } from "next-auth"
import { authOptions } from "../app/lib/route"


export const P2PTransaction = async ({
    transactions
}: {
    transactions: {
        time: Date,
        amount: number,
        receiver: string,
        sender: string,
        to:number,
        from:number
    }[]
}) => {
    const session = await getServerSession(authOptions);
    const userId = session?.user?.id;
    if (!transactions.length) {
        return <Card title="Recent Transactions">
            <div className="text-center pb-8 pt-8">
                No Recent transactions
            </div>
        </Card>
    }
    return <Card title="Recent Transactions">
        <div className="pt-2">
            {transactions.map(t => <div className="flex justify-between p-1">
                <div>
                    <div>
                        <div className="text-lg font-semibold">
                            {userId == t.to?"Received from":"Paid to"}
                         </div>
                         <div className="text-sm">
                            {userId == t.to?`${t.sender}`:`${t.receiver}`}
                         </div>
                    </div>
                    <div className="text-slate-600 text-xs">
                        {t.time.toDateString()}
                    </div>
                </div>
                <div className="flex flex-col justify-center text-lg font-semibold">
                   Rs {t.amount/100} /-
                </div> 

            </div>).reverse()}
        </div>
    </Card>
}