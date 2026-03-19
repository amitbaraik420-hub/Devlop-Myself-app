import { Suspense, useState } from 'react'
import Hero from './assets/hero'
import './App.css'
import Programing from './assets/progarming'
import Herooo from './assets/hello'
import axios from 'axios'
import AxIOS from './axiso'

const toldPost = fetch('https://jsonplaceholder.typicode.com/todos').then(data => data.json())
const toldPost2 = axios.get('/Marks.json');

function App() {

  return (
    <>
     <Hero></Hero>
        

  
    <Suspense fallback= {<h1>loding...</h1>}>
      <Programing toldes={toldPost}></Programing>
    </Suspense>


     <Suspense fallback = {<h1>loding...</h1>}>
      <AxIOS mark = {toldPost2}></AxIOS>
     </Suspense>



    </>
  )
}

export default App
