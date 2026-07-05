export default async function Blog1({params}) {
    const {id} = await params;
    console.log(id);
    return <div>
        <h1>Single Article: {id}</h1>
    </div>
}
    
