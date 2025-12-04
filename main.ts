let HAND = 0
input.onGesture(Gesture.Shake, function () {
    HAND = randint(1, 3)
    HAND = 0
    if (true) {
        basic.showIcon(IconNames.Diamond)
    } else if (false) {
        basic.showIcon(IconNames.Square)
    } else {
        basic.showIcon(IconNames.Scissors)
        music.play(music.tonePlayable(185, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    }
})
