const Gallery = [
    { 
        id: 1, 
        title: 'Canadian Urban Essence', 
        description: 'Captures the vibrant essence of a Canadian urban center.', 
        image: 'images/canadacity.jpg', 
        alt: 'Canadian Urban Essence', 
        author: 'Liam' 
    },
    { 
        id: 2, 
        title: 'Canada Digital Nomad Program', 
        description: 'Offers a 6-month visa initially, with the potential for indefinite stays.', 
        image: 'images/Canada-Nomad-Program.jpg', 
        alt: 'Canada Digital Nomad Program', 
        author: 'Emma' 
    },
    { 
        id: 3, 
        title: 'Top Canadian Cities for Students', 
        description: 'Offer vibrant campuses, diverse communities, and exceptional academic opportunities.', 
        image: 'images/Best_Canadian_Cities_for_International_Students.jpg', 
        alt: 'Top Canadian Cities for Students', 
        author: 'Noah' 
    },
    { 
        id: 4, 
        title: 'Canada Living Standards Comparison', 
        description: 'Canada living standards lag behind peers — can it bridge the gap?', 
        image: 'images/Canada_Living_Standards_Comparison.jpg', 
        alt: 'Canada Living Standards Comparison', 
        author: 'Olivia' 
    },
    { 
        id: 5, 
        title: 'Federal Government Impact in Canada', 
        description: 'Explore the role of the Federal Government in shaping Canadian policies and governance.', 
        image: 'images/Federal_Government_The_Canadian.jpg', 
        alt: 'Federal Government Impact in Canada', 
        author: 'Lucas' 
    },
    { 
        id: 6, 
        title: 'Federal Elections Overview', 
        description: 'Insights into Federal Elections in Canada', 
        image: 'images/Federal_Elections_Canada_Overview.jpg', 
        alt: 'Federal Elections Overview', 
        author: 'Ava' 
    },
    { 
        id: 7, 
        title: 'Future of GIS in Canada', 
        description: 'Forecasting the Future of GIS in Canada', 
        image: 'images/GIS_Future_Canada_Prediction.jpg', 
        alt: 'Future of GIS in Canada', 
        author: 'William' 
    },
    { 
        id: 8, 
        title: 'Government Offerings in Canada', 
        description: 'Discover 9 Free Government Offerings', 
        image: 'images/Nine_Free_Government_Offerings.jpg', 
        alt: 'Government Offerings in Canada', 
        author: 'Sophia' 
    }
];

function layout() {
    const galleryContainer = document.querySelector('.Pictures');

    Gallery.forEach(({ id, title, description, image, alt, author }) => {
        const Images = document.createElement('div');
        Images.classList.add('Images');
        Images.dataset.id = id;

        const img = document.createElement('img');
        img.src = image;
        img.alt = alt;

        const overlay = document.createElement('div');
        overlay.classList.add('overlay');

        const titleElem = document.createElement('h3');
        titleElem.textContent = title;

        const descriptionElem = document.createElement('p');
        descriptionElem.textContent = description;

        const authorElem = document.createElement('p');
        authorElem.textContent = `Author: ${author}`;

        overlay.appendChild(titleElem);
        overlay.appendChild(descriptionElem);
        overlay.appendChild(authorElem);

        Images.appendChild(img);
        Images.appendChild(overlay);

        galleryContainer.appendChild(Images);

        Images.addEventListener('click', () => openModal(image));
    });
}

function openModal(imageSrc) {
    const modal = document.getElementById('modal');
    const modalImage = document.getElementById('modal-image');

    modal.style.display = 'block';
    modalImage.src = imageSrc;

    const closeBtn = document.querySelector('.close');
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
}

layout();
