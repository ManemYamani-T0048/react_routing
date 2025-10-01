import EventItem from "../components/EventItem";
import { useRouteLoaderData,redirect } from "react-router-dom";
export default function EventDetailPage(){
    const data=useRouteLoaderData('event-detail');
    return(
        <EventItem event={data.event}/>
    )
}
export async function loader({request,params}){
    const id=params.id;
    console.log(id);
    const response = await fetch('http://localhost:8080/events/'+id);
      if (!response.ok) {
        throw new Response(JSON.stringify({message:'could not fetch data'}),{status:500});
     
      } else {
          return response;
      }
}
export async function action({request,params}){
     const id=params.id;
    
    const response = await fetch('http://localhost:8080/events/'+id,{
        method:'DELETE',
    });
      if (!response.ok) {
        throw new Response(JSON.stringify({message:'could not delete'}),{status:500});
     
      } else {
          return redirect('/events');
      }
}