import useCounter from "../../hooks/useCounter";
import '../../App.css';
import '../../index.css';

export default function MinusButton() {
    const { count, decrement, reset } = useCounter();
    return(
         <div className="flex flex-col items-center space-y-2 p-4 bg-gray-800 rounded shadow-md">
            <p className="text-2xl font-bold text-white">{count}</p>
            <div className="flex gap-2">
                <button 
                    onClick={decrement} 
                    className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
                >
                    -1
                </button>
                <button 
                    onClick={reset} 
                    className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                >
                    Reset
                </button>
            </div>
        </div>
    );
}