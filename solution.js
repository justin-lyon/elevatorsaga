/**
 * init and update functions are required.
 */
(function() {
    window.solution = {
        init: function(elevators, floors) {
          console.log('solution.js');
            // Initialize elevator behavior
            var elevator = elevators[0]; // in this solution we only use the first elevator

            // Whenever the elevator is idle (has no more queued destinations) ...
            elevator.on("idle", function() {
                // let's go to all the floors (or did we forget one?)
                elevator.goToFloor(0);
                elevator.goToFloor(1);
                elevator.goToFloor(2);
                elevator.goToFloor(3);
            });
        },
        update: function(dt, elevators, floors) {
            // We normally don't need to do anything here
        }
    };
})();