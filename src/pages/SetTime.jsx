/* eslint-disable no-undef */
export const SetTime = () => {
  const handleInput = () => input.value.length == 4 && localStorage.setItem("year", input.value);
  return (
    <>
      <div className="flex justify-center items-center min-h-screen flex-col gap-4 ">
        <span className="text-black font-bold text-4xl text-center px-4 z-50">
          <h1>Atur Waktu</h1>
        </span>
        <div className="text-black text-2xl z-50 border-1 border-black">
          <input
            type="number"
            id="input"
            className="w-[20em]"
            placeholder="ketik tahun yang akan dihitung mundur..."
            onChange={handleInput}
            autoComplete="off"
          />
        </div>
      </div>
    </>
  );
};
