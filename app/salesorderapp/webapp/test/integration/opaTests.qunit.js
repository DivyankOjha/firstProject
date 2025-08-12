sap.ui.require(
    [
        'sap/fe/test/JourneyRunner',
        'firstproject/app/salesorderapp/test/integration/FirstJourney',
		'firstproject/app/salesorderapp/test/integration/pages/OrderSetList',
		'firstproject/app/salesorderapp/test/integration/pages/OrderSetObjectPage'
    ],
    function(JourneyRunner, opaJourney, OrderSetList, OrderSetObjectPage) {
        'use strict';
        var JourneyRunner = new JourneyRunner({
            // start index.html in web folder
            launchUrl: sap.ui.require.toUrl('firstproject/app/salesorderapp') + '/index.html'
        });

       
        JourneyRunner.run(
            {
                pages: { 
					onTheOrderSetList: OrderSetList,
					onTheOrderSetObjectPage: OrderSetObjectPage
                }
            },
            opaJourney.run
        );
    }
);