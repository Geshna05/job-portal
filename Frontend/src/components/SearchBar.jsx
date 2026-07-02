function SearchBar(){

    return(

        <div className="max-w-5xl mx-auto mt-8 flex gap-4">

            <input

                type="text"

                placeholder="Search Jobs..."

                className="flex-1 border rounded-lg px-4 py-3"

            />

            <button

                className="bg-blue-600 text-white px-8 rounded-lg"

            >

                Search

            </button>

        </div>

    )

}

export default SearchBar;