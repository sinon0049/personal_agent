const chat = async() => {
    try {
        const response = await fetch(`${process.env.HOST}/chat`, {
            method: 'POST',
            body: JSON.stringify({
                model: process.env.MODEL,
                messages: [
                    {
                        role: 'user',
                        content: 'who are you?'
                    }
                ],
                stream: false
            })
        })

        const data = await response.json()
        console.log(data)
    } catch (error) {
        console.log(error)
    }  
}

chat()