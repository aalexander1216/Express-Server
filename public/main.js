$(document).ready(function () {

    $.getJSON("/data", function(data) {
        data.forEach(function(spot) {
            
            let row = $("<tr>");
            
            let nameCell = $("<td>");
            nameCell.text(spot.name);
            row.append(nameCell);

            let descriptionCell = $("<td>");
            descriptionCell.text(spot.description);
            row.append(descriptionCell);

            let mapsURL = "https://www.google.com/maps?q=" +
                spot.location[0] + "," + spot.location[1];

            let linkCell = $("<td>");
            let link = $("<a>");
            link.attr("href", mapsURL);
            link.text("Google Maps");
            
            linkCell.append(link);
            row.append(linkCell);

            $("#top-spots").append(row);
        });
    });

});