'use client'
import Image from "next/image";
import React, { useState, useEffect } from "react";

const Home = () => {
    const [select, setSelect] = useState('tanlanmagan');
    const [num1Value, setNum1Value] = useState(0);
    const [num2Value, setNum2Value] = useState(0);
    const [result, setResult] = useState(0)

    return (
        <div className="p-[2rem_3rem] text-slate-800 font-sans flex flex-col items-center justify-center transition-colors duration-300">

            <div className="w-full max-w-[1400px] bg-white rounded-[3rem] shadow-xl border border-sky-100 overflow-hidden p-8 space-y-8">

                <section className='space-y-6'>

                    <div className="space-y-2 flex gap-[2rem] sm:flex-row flex-col">
                        <div>
                            <label htmlFor="num1" className="flex font-semibold text-sky-700 my-2">birinchi soni kiriting</label>
                            <input
                                onChange={e => setNum1Value(Number(e.target.value) || 0)}
                                type="number"
                                id="num1"
                                className="w-full border-2 border-sky-100 focus:shadow-xl shadow-sky-500/10 focus:border-sky-500 outline-none rounded-full text-2xl p-5 text-slate-800 transition-all font-mono font-bold"
                                placeholder="0"
                                value={num1Value || ''}
                            />
                        </div>
                        <div>
                            <label htmlFor="num2" className="flex font-semibold text-sky-700 my-2">ikkinchi soni kiriting</label>
                            <input
                                onChange={e => setNum2Value(Number(e.target.value) || 0)}
                                type="number"
                                className="w-full border-2 border-sky-100 focus:shadow-xl shadow-sky-500/10 focus:border-sky-500 outline-none rounded-full text-2xl p-5 text-slate-800 transition-all font-mono font-bold"
                                id="num2"
                                placeholder="0"
                                value={num2Value || ''}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <div className='grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-full '>
                            {['+', '-', '*', '/'].map((item) => (
                                <button
                                    key={item}
                                    onClick={() => setSelect(item)}
                                    className={`py-3 px-1.4 rounded-full cursor-pointer text-4xl flex align-center justify-center capitalize font-semibold transition-all duration-300 ${select === item
                                        ? 'bg-sky-400 text-white scale-[1.03]'
                                        : 'text-sky-700 hover:bg-sky-100/50 hover:text-sky-900 hover:shadow-xl shadow-sky-500/10'
                                        }`}
                                >
                                    {item}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="pt-2">
                        <button
                            onClick={() => {
                                if (select) {
                                    setResult(
                                        select === '+' ? num1Value + num2Value :
                                            select === '-' ? num1Value - num2Value :
                                                select === '*' ? num1Value * num2Value :
                                                    select === '/' ? num1Value / num2Value : 0
                                    );
                                }
                            }}
                            className="w-full py-4 bg-sky-400 hover:bg-sky-500 hover:shadow-xl shadow-sky-500/10 cursor-pointer text-white font-bold text-lg rounded-full transition-all duration-300 shadow-md shadow-sky-600/10 active:scale-[0.99] active:bg-sky-800 uppercase tracking-wider"
                        >
                            Tasdiqlash
                        </button>
                    </div>

                </section>
                <section className="flex flex-col gap-[1.4rem] p-[1rem_2rem] align-center justify-center w-full text-center bg-sky-100 rounded-full overflow-scroll">
                    <p className="text-sky-700 text-2xl">natija</p>
                    <h1 className="text-4xl">{result}</h1>
                </section>
            </div >

        </div >
    );
}

export default Home;