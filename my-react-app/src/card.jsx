import profilepic from './assets/naymar.png'

function Card(){
    return(
        <div class="Card">
            <img class="Card-image" src={profilepic} alt="profile picture" />
            <h2 class="Card-title">Clinton Akp</h2>
            <p className='Card-text'>I like coding and play video games</p>
        </div>
    )

}

export default Card