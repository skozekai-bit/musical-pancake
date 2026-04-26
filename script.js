@RestController
@RequestMapping("/api/gear-sync")
public class GearSyncController {

    @GetMapping("/artist/{name}")
    public ArtistSettings getArtistGear(@PathVariable String name) {
        // In a real app, this would query a database or an external API
        if (name.equalsIgnoreCase("nirvana")) {
            return new ArtistSettings("DS-1 Distortion", 0.8, 4000, "Corus", true);
        } else if (name.equalsIgnoreCase("pinkfloyd")) {
            return new ArtistSettings("Big Muff", 0.3, 2500, "Delay/Reverb", true);
        }
        return new ArtistSettings("Clean", 0.0, 5000, "None", false);
    }
}

