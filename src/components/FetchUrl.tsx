import React, { useState } from 'react';

export const FetchUrl = ({setRaw}: {setRaw: React.Dispatch<React.SetStateAction<string>>}) => {
    const [url, setUrl] = useState('')
    const [statusLine, setStatusLine] = useState<number | null>(null)
    const [statusText, setStatusText] = useState<string>('')

    async function fetchHandler() {
        try {
            const myHeaders = new Headers();
            myHeaders.append("Content-Type", "text/html");
            myHeaders.append("Access-Control-Allow-Origin", "*")
            const headersObject: string[] = []
            const res = await fetch(url, {headers: myHeaders})
            setStatusText(res.statusText)
            const resText = await res.text()
            setStatusLine(res.status)
            for (const pair of res.headers.entries()) {
                const headerString = `${pair[0]}: ${pair[1]}`
                headersObject.push(headerString)
            }
            const headersStringified = headersObject.join('\r\n')
            setRaw(`HTTP/1.1 ${statusLine} ${statusText} \r\n\r\n ${headersStringified} \r\n\r\n ${resText}`)
        } catch (error) {
            console.error(error);
        }
    }
    return (
        <div className="flex flex-row gap-2">
            <input className="grow-10 h-10 font-mono text-sm bg-white border border-gray-300 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-blue-500 " placeholder="enter url: https://pokeapi.co/api/v2/pokemon/ditto" onChange={(e) => setUrl(e.target.value)} />
            <button 
                onClick={fetchHandler} 
                className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-colors cursor-pointer">
                    Fetch URL
            </button>
        </div>
    )
}