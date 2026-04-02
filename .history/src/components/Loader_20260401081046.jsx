

export async function Loader() {    
    return {message:"Loading..."} 
    
}

export default function LoaderComponent({loaderData}) {
    return <h1>{loaderData.message} </h1>
}
