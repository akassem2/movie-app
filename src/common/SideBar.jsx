import { CalendarIcon, HomeIcon, PlayIcon, SearchIcon, StarIcon, TrendingUp } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router';

function SideBar() {

    const sidebarOptions = [
        {
            label: "Home",
            icon: <HomeIcon />,
            path: '/',
        },
        {
            label: "Trending",
            icon: <TrendingUp />,
            path: '/trending',
        },
        {
            label: "Top Rated",
            icon: <StarIcon />,
            path: '/top-rated',
        },
        {
            label: "Upcoming",
            icon: <CalendarIcon />,
            path: '/upcoming',
        },
        {
            label: "Now Playing",
            icon: <PlayIcon />,
            path: '/now-playing',
        },
    ];

  return (
    <div className='fixed top-0 left-0 h-screen w-1/6 bg-gray-900 p-4 overflow-y-auto'>
        <p className='text-2xl font-bold text-center mb-10'>Movie App</p>
        <div className='flex items-center gap-2 mb-4 bg-black rounded-md mr-1 pr-2'>
            <input type='text' className='w-ful p-2 rounded-md' placeholder='Search'/>
            <button>
                <SearchIcon />
            </button>
        </div>
        {sidebarOptions.map((option) => (
            <Link to={option.path} key={option.label} className='flex items-center gap-2 p-4 hover:bg-gray-800 rounded-md'> 
                {option.icon} <span>{option.label}</span>
            </Link>
        ))}
    </div>
  );
}

export default SideBar