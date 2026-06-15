'use client'
import Image from "next/image";
import React, { useState, useEffect } from "react";

const Home = () => {
    const [count, setCount] = useState(500000);
    const [windowState, setWindowState] = useState('balans');
    const [select, setSelect] = useState('balans');
    const [inputValue, setInputValue] = useState(0);

    useEffect(() => {
        if (windowState === 'chiqish') {
            setCount(500000);
        }
    }, [windowState]);

    const [chek, setChek] = useState(
        {
            name: select,
            narx: inputValue,
            balans: count
        }
    )

    useEffect(() => {
        setChek(
            {
                name: select,
                narx: inputValue,
                balans: count
            }
        )
    }, [windowState])

    return (
        <div className="p-[2rem_3rem] text-slate-800 font-sans flex flex-col items-center justify-center transition-colors duration-300">

            <div className="w-full max-w-[1400px] bg-white rounded-[5rem] shadow-xl border border-sky-100 overflow-hidden p-8 space-y-8">

                <section className='w-full min-h-[160px] p-8 bg-sky-400 rounded-[5rem] text-white flex flex-col items-center justify-center text-center shadow-inner transition-all duration-300'>
                    {
                        windowState === 'balans' && (
                            <h1 className="text-3xl font-bold tracking-wide transition-all">
                                Balans: <span className="text-sky-100">{count} UZS</span>
                            </h1>
                        )
                    }
                    {
                        windowState === 'kiritish' && (
                            <div className="space-y-2 animate-fade-in">
                                <h1 className="text-lg text-sky-100 font-medium">Siz {inputValue} UZS kiritdingiz</h1>
                                <h3 className="text-3xl font-bold">Balans: {count} UZS</h3>
                            </div>
                        )
                    }
                    {
                        windowState === 'olish' && (
                            <div className="space-y-2 animate-fade-in">
                                <h1 className="text-lg text-sky-100 font-medium">Siz {inputValue} UZS yechib oldingiz</h1>
                                <h3 className="text-3xl font-bold">Balans: {count} UZS</h3>
                            </div>
                        )
                    }
                    {
                        windowState === 'chiqish' && (
                            <h1 className="text-2xl font-sans text-sky-50">Siz hisobdan chiqdingiz</h1>
                        )
                    }
                    {
                        windowState === 'xato' && (
                            <h1 className="text-2xl font-bold text-red-200 uppercase tracking-wide">Xatolik yuz berdi!</h1>
                        )
                    }
                </section>

                <section className='space-y-6'>

                    <div className="space-y-2">
                        <div className="relative">
                            <input
                                onChange={e => setInputValue(Number(e.target.value) || 0)}
                                type="number"
                                className="w-full border-2 border-sky-100 focus:border-sky-500 outline-none rounded-full text-2xl p-5 text-slate-800 transition-all font-mono font-bold"
                                placeholder="0"
                                value={inputValue || ''}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <div className='grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-full '>
                            {['balans', 'kiritish', 'olish', 'chiqish'].map((item) => (
                                <button
                                    key={item}
                                    onClick={() => setSelect(item)}
                                    className={`py-4 px-2 rounded-full cursor-pointer capitalize font-sans transition-all duration-300 ${select === item
                                            ? 'bg-sky-400 text-white scale-[1.03]'
                                            : 'text-sky-700 hover:bg-sky-100/50 hover:text-sky-900'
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
                                if (select === 'balans' || select === 'chiqish') {
                                    setWindowState(select);
                                    return;
                                }

                                if (inputValue > 0) {
                                    if (select === 'kiritish') {
                                        setCount(prev => prev + inputValue);
                                        setWindowState(select);
                                    } else if (select === 'olish') {
                                        if (count >= inputValue) {
                                            setCount(prev => prev - inputValue);
                                            setWindowState(select);
                                        } else {
                                            setWindowState('xato');
                                        }
                                    }
                                } else {
                                    setWindowState('xato');
                                }
                            }}
                            className="w-full py-5 bg-sky-400 hover:bg-sky-500 cursor-pointer text-white font-bold text-lg rounded-full transition-all duration-300 shadow-md shadow-sky-600/10 active:scale-[0.99] active:bg-sky-800 uppercase tracking-wider"
                        >
                            Tasdiqlash
                        </button>
                    </div>

                </section>

                <section className="p-[2rem] bg-sky-300 rounded-[3rem] flex flex-col gap-[1rem]">
                    <p className="text-sky-200 uppercase text-2xl">chek</p>
                    <h2 className="text-2xl">siz {chek.name} ni tanladingiz</h2>
                    <h1 className="text-2xl">balans {chek.balans} UZS</h1>
                    <h2>siz {chek.narx} UZS {chek.name === 'kiritish' ? 'kiritib' : 'yechib'} oldingiz</h2>
                </section>
            </div>

        </div>
    );
}

export default Home;