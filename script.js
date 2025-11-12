window.addEventListener('scroll',() => {
            let navbar = document.querySelector('.red-navbar')
            if(window.scrollY > 50) {
                navbar.style.background = 'linear-gradient(135deg, #a50018, #cc001f)'
            } else {
                navbar.style.background = 'transparent'
            }
        })

