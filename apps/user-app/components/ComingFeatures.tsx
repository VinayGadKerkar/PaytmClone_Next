export default function () {
    return <div className="w-full">
        <div className=" text-center p-6 font-bold text-slate-700 text-3xl">Features Coming Soon</div>
        <div className="flex w-full">
            <div className="m-10 p-6  w-44 border-solid border-2 border-slate-200 hover:border-slate-300 rounded">
                <Recharge />
                <div className="text-xl text-semibold text-center pt-2">
                    Mobile Recharge
                </div>
            </div>
            <div className="m-10 p-6 w-44 border-solid border-2 border-slate-200 hover:border-slate-300  rounded">
                <Scanner />

                <div className="text-xl text-semibold text-center pt-2">
                    Scan to Pay
                </div>
            </div>
            <div className="m-10 p-6 w-44 border-solid border-2 border-slate-200 hover:border-slate-300 rounded">
                <Rewards />
                <div className="text-xl text-semibold text-center pt-2">
                    Rewards
                </div>
            </div>
            <div className="m-10 p-6 w-44 border-solid border-2 border-slate-200 hover:border-slate-300 rounded">
                <WithDraw/>
                <div className="text-xl text-semibold text-center pt-2">
                    Withdraw To Bank
                </div>
            </div>
        </div>
    </div>
}
function Recharge() {
    return <div className="flex justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-12">
            <path stroke-linecap="round" stroke-linejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 0 0 6 3.75v16.5a2.25 2.25 0 0 0 2.25 2.25h7.5A2.25 2.25 0 0 0 18 20.25V3.75a2.25 2.25 0 0 0-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
        </svg>
    </div>
}
function Scanner() {
    return <div className="flex justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-12">
            <path stroke-linecap="round" stroke-linejoin="round" d="M7.5 3.75H6A2.25 2.25 0 0 0 3.75 6v1.5M16.5 3.75H18A2.25 2.25 0 0 1 20.25 6v1.5m0 9V18A2.25 2.25 0 0 1 18 20.25h-1.5m-9 0H6A2.25 2.25 0 0 1 3.75 18v-1.5M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
        </svg>

    </div>
}
function Rewards() {
    return <div className="flex justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-12">
            <path stroke-linecap="round" stroke-linejoin="round" d="M21 11.25v8.25a1.5 1.5 0 0 1-1.5 1.5H5.25a1.5 1.5 0 0 1-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 1 0 9.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1 1 14.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z" />
        </svg>


    </div>
}
function WithDraw() {
    return <div className="flex justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-12">
  <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" />
</svg>



    </div>
}