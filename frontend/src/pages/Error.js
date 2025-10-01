import PageContent from "../components/PageContent"
import { useRouteError } from "react-router-dom"
export default function ErrorPage(){
    const error=useRouteError();
    let title="error occured";
    let message='Something went wrong!';
    if(error.status===500)
        message=JSON.parse(error.data).message;
        
    if(error.status===404){
        title='page not found';
        message='url might be wrong';
    }
    return(
        <PageContent title={title}>{message}</PageContent>
    )
}