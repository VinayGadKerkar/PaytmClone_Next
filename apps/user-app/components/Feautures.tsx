

export default function () {
    return <div className="w-full">
        <div className=" text-center p-6 font-bold text-slate-700 text-3xl">Available Features</div>
        <div className="flex w-full">
            <div className="m-10 p-6  w-44 border-solid border-2 border-slate-200 hover:border-slate-300 rounded">
                <ToMobileNumber />
                <div className="text-xl text-semibold text-center pt-2">
                    Transfer To Mobile Number
                </div>
            </div>
            <div className="m-10 p-6 w-44 border-solid border-2 border-slate-200 hover:border-slate-300  rounded">
                <AddMoney />

                <div className="text-xl text-semibold text-center pt-2">
                    Add Money From Bank
                </div>
            </div>
            <div className="m-10 p-6 w-44 border-solid border-2 border-slate-200 hover:border-slate-300 rounded">
                <CheckBalance />
                <div className="text-xl text-semibold text-center pt-2">
                    Check Balance
                </div>
            </div>
        </div>
    </div>
}

function ToMobileNumber() {
    return <div className="flex justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-12">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
        </svg>

    </div>
}
function P2PTranfersIcon() {
    return <div className="flex justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-12">
            <path stroke-linecap="round" stroke-linejoin="round" d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
        </svg>


    </div>
}
function CheckBalance() {
    return <div className="flex justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-12">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0 0 12 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75Z" />
        </svg>


    </div>
}
function AddMoney() {
    return <div className="flex justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-12">
            <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 4.5-15 15m0 0h11.25m-11.25 0V8.25" />
        </svg>



    </div>
}