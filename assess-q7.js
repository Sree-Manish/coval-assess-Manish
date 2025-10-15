
//  Display current date using below format

function get_formatted_Date(){
    return (new Date()).toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    }).replaceAll(' ', '-')
}

console.log(get_formatted_Date())