import { Card } from "@repo/ui/card"

export const OnRampTransactions = ({
    transactions
}: {
    transactions: {
        time: Date,
        amount: number,
        status: string,
        provider: string
    }[]
}) => {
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
                    <div className="text-sm">
                        {t.status == 'Success'?"Recieved INR":""}
                        {t.status == 'Failure'?"Transaction Failed":""}
                        {t.status == 'Processing'?"Transaction Processing":""}
                    </div>
                    <div className="text-slate-600 text-xs">
                        {t.time.toDateString()}
                    </div>
                </div>
                <div className="flex flex-col justify-center">
                {t.status == 'Success'?`+ Rs ${t.amount / 100}`:""}
                {t.status == 'Processing'?`Rs ${t.amount / 100}`:""}
                    
                </div>

            </div>)}
        </div>
    </Card>
}