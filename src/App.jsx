import React from 'react'
import { useState } from 'react'

function App() {

  const [searchInput,setSearchInput] = useState("");
  const [userData,setUserData] = useState(null);
  const [userRepos,setUserRepos] = useState([]);
  const [isLoading,setIsLoading] = useState(false);
  const [errorMessage,setErrorMessage] = useState("");
  


  const handleSearch = async (e) => {
    e.preventDefault();
    const target = searchInput.trim();
    if(!target) return ;

    setIsLoading(true);
    setErrorMessage("");
    setUserData(null);
    setUserRepos([]);

    try{

      const response = await fetch(`https://api.github.com/users/${encodeURIComponent(target)}`)

      if(response.status ===404){
        setErrorMessage("User not Found");
        setIsLoading(false);
        return;
      }

      if(!response.ok){
        setErrorMessage("API error occurred");
        setIsLoading(false);
        return;
      }

      const data = await response.json();

      const repoResponse = await fetch(`https://api.github.com/users/${encodeURIComponent(target)}/repos?sort=stars&direction=desc&per_page=4`);

      const reposData = repoResponse.ok ? await repoResponse.json() : [];

      setUserData(data);
      setUserRepos(reposData.slice(0,4));

    }
    catch(err){
      setErrorMessage("Network Error");
    }

    finally{
      setIsLoading(false);
    }
  }
  return (
    <div>
      
    <div className='main-h-screen bg-slate-50 text-slate-950 flex flex-col font-sans'>
      <main className='max-w-2xl mx-auto w-full px-4 py-12 flex-1 flex flex-col gap-6'>
        <div className='text-center flex flex-col gap-1'>
          <h1 className='font-bold text-3xl text-slate-950 tracking-tight'>GitHub Profile Finder</h1>
          <p className='text-sm text-slate-950'>Search any GitHub user to view their stats and top repositories</p>

        </div>


            <div className='bg-white border border-slate-300 rounded-2xl p-5 shadow-sm'>

              <form onSubmit={handleSearch} className="flex gap-2 flex-col sm:flex-row">
                <input type="text" value={searchInput} onChange={(e)=>setSearchInput(e.target.value)} placeholder="Enter the GitHubID......"
                className="flex-1 px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 placeholder-slate-400 font-mono"></input>
                <button type="submit" disabled={isLoading || !searchInput.trim()} className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text0sm font-semibold rounded-lg shadow-sm">{isLoading ? "loading" : "search"}</button>
              </form>
            </div>



            {
              !userData && !isLoading && !errorMessage &&(
                <div className="py-12 px-4 text-center bg-white border border-slate-200 border-dashed rounded-xl shadow-sm">
                  <p className="text-sm text-slate-500 font-medium">
                    Enter a Username above to search for a profile.
                  </p>
                </div>
              )
            }

            {
              isLoading && (
                <div className="p-8 text center bg-white border border-slate-200 rounded-2xl text-slate-500 text-sm animate-pulse shadow-sm">
                  Loading...

                </div>
              )
            }

            {
              userData && isLoading && (
                <div>

                </div>
              )
            }

      </main>
    </div>


    </div>
  )
}

export default App
