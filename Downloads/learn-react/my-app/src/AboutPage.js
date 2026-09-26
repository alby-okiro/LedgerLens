const user = {
    name: 'Albert Matara',
    imageUrl: 'https://react.dev/images/docs/scientists/yXOvdOSs.jpg',
    imageSize: 90,
};

export default function AboutPage(){
    return (
        <>
        <h1> Hello there this is the about page for this project</h1>
        <p> More info to proceed.</p>
        <img 
        className="avatar"
        src = {user.imageUrl}
        alt = {'photo of ' + user.name}
        style = {{
            width: user.imageSize,
            height: user.imageSize
        }}
        
        />
        </>
    );
}