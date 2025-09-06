import { useCallback, useEffect, useRef, useState } from "react"

export default function Generator() {
  const [length, setlength] = useState(8);
  const [number, setNumber] = useState(false);
  const [char, setChar] = useState(false);
  const [Password, setPassword] = useState("");
  const passwordRef = useRef(null);

  const copyPasswordOnclick = useCallback(() => {
    passwordRef.current?.select()
    passwordRef.current?.setSelectionRange(0, 3)
    window.navigator.clipboard.writeText(Password);
  }, [Password]);

  const PassGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYX";
    if (number) str += "0123456789";
    if (char) str += "!@#%$^&*?~";
    for (let i = 1; i <= length; i++) {
      let ind = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(ind);
    }
    setPassword(pass);
  }, [length, number, char, setPassword])

  useEffect(() => {
    PassGenerator();
  }, [length, number, char, PassGenerator])
  return (
    <>
      <div className="w-full relative  max-w-md m-auto rounded-xl top-12 bg-black shadow-md">

        <h1 className="text-white  text-center px-3 py-2 text-xl">Password Generator</h1>

        <div className="flex shadow-md overflow-hidden m-2 ">
          <input
            type="text"
            value={Password}
            className="py-1 px-2 w-full rounded m-2 "
            placeholder="Password"
            readOnly
            ref={passwordRef}
          />
          <button
            onClick={copyPasswordOnclick}
            className=" bg-blue-500 m-2 px-3 py-1 rounded-md text-white font-bold shrink-0">
            Copy
          </button>
        </div>
        <div className="flex w-full font-bold text-sm text-orange-500 shrink-0">
          <div className="flex gap-x-1 mx-2 my-3 p-1">
            <input
              type="range"
              min={8}
              max={100}
              value={length}
              className="cursor-pointer "
              onChange={(e) => { setlength(e.target.value) }}
            />
            <label >Length : {length}</label>
          </div>
          <div className="flex gap-x-2 mx-2 my-3 p-1">
            <input
              type="checkbox"
              defaultChecked={number}
              id="numberInput"
              onChange={() => { setNumber((prev) => !prev) }}
            />
            <label > Number </label>
            <input
              type="checkbox"
              defaultChecked={char}
              id="charInput"
              onChange={() => { setChar((prev) => !prev) }}
            />
            <label > Characters </label>
          </div>
        </div>

      </div>
    </>
  )
}