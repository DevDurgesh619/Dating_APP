import PhotoFrame from "../photoContainer";

export default function UploadPhoto(){

    return(
        <div className="p-4">
            <h1 className="font-medium text-lg text-gray-800 ">Photos and Videos</h1>
            <h1 className="font-normal text-sm text-gray-600">Pick some that show the true you</h1>
            <div className="grid grid-cols-3 grid-rows-2 gap-3 p-4">
            <PhotoFrame />
            <PhotoFrame />
            <PhotoFrame />
            
            <PhotoFrame />
            <PhotoFrame />
            <PhotoFrame />
            </div>

        </div>
    )
}