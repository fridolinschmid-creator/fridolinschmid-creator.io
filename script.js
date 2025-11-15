$(document).ready(function() {
    function showGame(game) {
        $('#game-selection').hide();
        $('.game-wrapper').hide();
        $('#' + game + '-container').show();
    }

    function showMenu() {
        $('#game-selection').show();
        $('.game-wrapper').hide();
        // Potentially stop games here if they have such an API
    }

    $('#play-tetris').on('click', function() {
        showGame('tetris');
        // Initialize Tetris only if it hasn't been initialized yet
        if (!$('#tetris-game').data('blockrain-game')) {
            $('#tetris-game').blockrain();
        }
    });

    $('#play-snake').on('click', function() {
        showGame('snake');
    });

    $('.back-to-menu').on('click', function() {
        showMenu();
    });
});
