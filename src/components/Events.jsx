import '../lib/cscUiTheme.js'
import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import {
    CPagination, CCheckbox, CSelect, CButton, CModal, CCard,
    CCardTitle, CCardContent, CCardActions
} from '@cscfi/csc-ui-react';
import { EventCardComponent } from './EventCards';

//Split events to past and upcoming ones
const SplitEvents = (events, now) => {
    let res = { upcoming: [], past: [] };
    events.forEach(event => {
        (new Date(event.date) >= now ? res.upcoming : res.past).push(event);
    });
    return res;
};

//Display the filter sidebar
const EventFilters = ({ filters, handleFilterChange }) => {
    const handleCheckboxChange = useCallback((category, option) => {
        handleFilterChange({
            ...filters,
            [category]: { ...filters[category], [option]: !filters[category][option] } //toggle the state
        });
    }, [filters, handleFilterChange]);

    const handleChangeTheme = useCallback(selectedTheme => {
        handleFilterChange({ ...filters, Theme: selectedTheme.detail || '' }); //update theme or set to '' of reset
    }, [filters, handleFilterChange]);

    return (
        <div className='flex flex-col gap-[24px] text-on-surface max-h-[85vh] mb-[12px] overflow-y-auto'>
            {Object.entries(filters).slice(0, -1).map(([category, options]) => ( //slice(0,-1) to exclude Theme
                <FilterCategory
                    key={category}
                    category={category}
                    options={options}
                    handleCheckboxChange={handleCheckboxChange}
                />
            ))}
            <FilterTheme
                selectedTheme={filters.Theme}
                handleChangeTheme={handleChangeTheme}
            />
        </div>
    );
};


//Checkbox filters
const FilterCategory = ({ category, options, handleCheckboxChange }) => (
    <fieldset>
        <legend className='font-bold mb-[2px]'>{category}</legend>
        {Object.keys(options).map(option => ( //generate a chekcbox for each filter category
            <CCheckbox
                key={option}
                hideMessage
                checked={options[option]}
                onChange={() => handleCheckboxChange(category, option)}
            >

                <p className='text-sm'>{option}</p>
            </CCheckbox>
        ))}
    </fieldset>
);

//Theme filter
const FilterTheme = ({ selectedTheme, handleChangeTheme }) => (
    <div>
        <p className='font-bold mb-[2px]' aria-hidden='true'>Theme</p>
        <CSelect
            hideMessage={true}
            aria-label='Theme'
            className='py-2'
            clearable
            value={selectedTheme}
            items={[
                { name: 'HPC+QC+AI', value: 'HPC+QC+AI' },
                { name: 'Programming', value: 'Programming' },
                { name: 'Webinar/Lecture', value: 'Webinar/Lecture' },
                { name: 'Course/Workshop', value: 'Course/Workshop' },
            ]}
            placeholder='Choose a theme'
            onChange={handleChangeTheme}
        />
    </div>
);

//Modal filter for mobile
const FilterModal = ({ isModalOpen, setIsModalOpen, filters, handleFilterChange }) => {

    return (
        <CModal
            aria-label="Filters"
            key={isModalOpen ? 'open' : 'closed'}
            value={isModalOpen}
            dismissable
            onUpdateValue={event => setIsModalOpen(event.detail)}
        >
            <CCard className='overflow-scroll lg:overflow-hidden! max-h-[80vh]'>
                <CCardTitle>Filters</CCardTitle>
                <CCardContent>
                    <EventFilters
                        filters={filters}
                        handleFilterChange={handleFilterChange}
                    />
                </CCardContent>
                <CCardActions justify='end'>
                    <CButton onClick={() => setIsModalOpen(false)} appearance="text">Close</CButton>
                </CCardActions>
            </CCard>
        </CModal>
    );
};

//Scroll a section heading just below the navbar
const scrollToSection = id => {
    const section = document.getElementById(id);
    if (!section) return;
    const yOffset = -80; // Account for navbar
    window.scrollTo({
        top: section.getBoundingClientRect().top + window.pageYOffset + yOffset,
        behavior: 'smooth'
    });
};

//List events in a grid with pagination
const EventsList = ({ id, title, events, paginationOptions, handlePageChange, showFilters, onOpenDialog }) => {
    return (
        <div id={id}>
            <div className='flex flex-row justify-between'>
                <h2 className=''>{title}</h2>
                {showFilters && //to not show the button on every EventsList instance
                    <CButton
                        className='flex items-center py-2 lg:hidden'
                        onClick={() => onOpenDialog()}
                    >
                        Filters
                    </CButton>
                }
            </div>
            {events.length ? (
                <>
                    <div className='grid grid-cols-1 py-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6'>
                        {events.slice(
                            (paginationOptions.page - 1) * paginationOptions.pageSize,
                            (paginationOptions.page - 1) * paginationOptions.pageSize + paginationOptions.pageSize
                        ).map(({ key, ...event }) => (
                            <EventCardComponent key={key} {...event} />
                        ))}
                    </div>
                    <CPagination
                        value={paginationOptions}
                        hideDetails
                        onChange={handlePageChange}
                    />
                </>
            ) : (
                <p className='pt-6 pb-8'>No {title.toLowerCase()}.</p>
            )}
        </div>
    )
};


//Full events component
export const Events = ({ events, buildTime }) => {
    // The first render splits at build time so it matches the prerendered HTML; the effect below re-splits at the current time
    const [now, setNow] = useState(() => new Date(buildTime));
    useEffect(() => setNow(new Date()), []);
    const events_dict = useMemo(() => SplitEvents(events, now), [events, now]);
    const [isModalOpen, setIsModalOpen] = useState(false); //modal control
    const [filters, setFilters] = useState({
        "Skill level": { "Advanced": false, "Beginner": false },
        "Pricing": { "Free of charge": false },
        "Type": { "Online": false, "Hybrid": false, "Onsite": false },
        "Theme": "",
    }); //filter state

    const [optionsPast, setOptionsPast] = useState({
        itemCount: events_dict.past.length,
        pageSize: 8,
        page: 1,
        pageSizes: [5, 10, 15, 25, 50]
    }); //pagination control for past events

    const [optionsUpcoming, setOptionsUpcoming] = useState({
        itemCount: events_dict.upcoming.length,
        pageSize: 8,
        page: 1,
        pageSizes: [5, 10, 15, 25, 50]
    }); //pagination control for upcoming events

    const [filteredEvents, setFilteredEvents] = useState(events_dict);

    const pageUpcoming = useRef(1);
    const pagePast = useRef(1);
    const pendingScroll = useRef(false);

    useEffect(() => {
        document.body.classList.add("min-w-fit");
    }, []);

    useEffect(() => {
        document.body.style.overflow = isModalOpen ? 'hidden' : 'visible';

        if (!isModalOpen && pendingScroll.current) {
            pendingScroll.current = false;
            scrollToSection('upcoming');
        }

        return () => {
            document.body.style.overflow = 'visible';
        };
    }, [isModalOpen]);

    useEffect(() => {
        const applyFilters = (event) => {

            const themeOptions = event.filters?.Theme?.split(',').map(opt => opt.trim().toLowerCase()) || [];
            if (filters.Theme && !themeOptions.includes(filters.Theme?.toLowerCase())) {
                return false;
            }

            return Object.entries(filters).every(([category, options]) => {
                if (category === "Theme") return true;

                // Create an array of only the options that are checked (active)
                const activeOptions = Object.entries(options)
                    .filter(([_, checked]) => checked)
                    .map(([option, _]) => option);

                // If no options are active in this category, do not filter out the event:
                if (activeOptions.length === 0) return true;

                // Otherwise, check if the category value of the event is in the active options array:
                const eventOptions = event.filters?.[category]?.split(',').map(opt => opt.trim()) || [];
                return activeOptions.some(opt => eventOptions.includes(opt));
            });
        };

        //apply filter
        const filtered = {
            past: events_dict.past.filter(applyFilters),
            upcoming: events_dict.upcoming.filter(applyFilters)
        };
        setFilteredEvents(filtered);

        //also update item count in pagination options
        setOptionsUpcoming(prev => ({ ...prev, itemCount: filtered.upcoming.length }));
        setOptionsPast(prev => ({ ...prev, itemCount: filtered.past.length }));
    }, [filters, events_dict]);

    const onOpenDialog = () => { //modal control
        setIsModalOpen(true);
    };

    const handlePageChange = (setOptions, pageRef, id) => (event) => {
        const nextPage = event.detail.page;
        const clicked = nextPage !== pageRef.current;

        pageRef.current = nextPage;
        setOptions(prev => ({ ...prev, page: nextPage }));

        if (clicked) scrollToSection(id);
    };

    const handleFilterChange = (newFilters) => {
        setFilters(newFilters);

        pageUpcoming.current = 1;
        pagePast.current = 1;
        setOptionsUpcoming(prev => ({ ...prev, page: 1 }));
        setOptionsPast(prev => ({ ...prev, page: 1 }));

        if (isModalOpen) {
            pendingScroll.current = true;
        } else {
            scrollToSection('upcoming');
        }
    };

    return (

        <div className='lg:grid grid-cols-5 gap-8 text-on-surface'>
            <div className='mt-8 hidden lg:block lg:sticky lg:top-16 xl:top-20 lg:self-start z-10 scroll-smooth'>
                <EventFilters filters={filters} handleFilterChange={handleFilterChange} />
            </div>
            <div className='mt-8 md:py-0 col-span-4'>
                <EventsList
                    id="upcoming"
                    title='Upcoming events'
                    events={[...filteredEvents.upcoming].reverse()}
                    paginationOptions={optionsUpcoming}
                    handlePageChange={handlePageChange(setOptionsUpcoming, pageUpcoming, 'upcoming')}
                    showFilters={true}
                    onOpenDialog={onOpenDialog}
                />
                <div className="h-[80px]" />
                <EventsList
                    id="past"
                    title='Past events'
                    events={[...filteredEvents.past].reverse()}
                    paginationOptions={optionsPast}
                    handlePageChange={handlePageChange(setOptionsPast, pagePast, 'past')}
                />
            </div>
            <FilterModal
                isModalOpen={isModalOpen}
                setIsModalOpen={setIsModalOpen}
                filters={filters}
                handleFilterChange={handleFilterChange}
            />
        </div>


    );
};
