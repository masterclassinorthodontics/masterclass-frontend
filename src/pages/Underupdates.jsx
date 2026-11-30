// UnderUpdates.jsx
import { Helmet } from 'react-helmet'
import '../App.css'

const UnderUpdates = () => {
    return (
        <>
            <Helmet>
                <title>Masterclass in Orthodontics</title>
                <meta name="robots" content="noindex, nofollow" />
            </Helmet>

            <div
                style={{
                    minHeight: '100vh',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                    padding: '2rem',
                }}
            >
                <h1
                    style={{
                        fontSize: 'clamp(2.25rem, 6vw, 4.5rem)',
                        lineHeight: 1.15,
                        margin: 0,
                    }}
                >
                THE WEBSITE IS UNDERGOING <br /> RENOVATION AND UPDATES... <br/> <br/>
                WE ARE COMING BACK SHORTLY <br/> <br/>
                STAY TUNED
                </h1>
            </div>
        </>
    )
}

export default UnderUpdates