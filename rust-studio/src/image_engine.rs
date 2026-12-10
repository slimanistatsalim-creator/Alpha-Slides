use std::collections::HashMap;
use std::path::Path;
use crate::StudioResult;

pub struct ImageCache {
    textures: HashMap<String, (u32, u32, Vec<u8>)>,
}

impl ImageCache {
    pub fn new() -> Self {
        Self {
            textures: HashMap::new(),
        }
    }

    pub fn load_from_path(&mut self, path: &Path) -> StudioResult<(u32, u32)> {
        let key = path.to_string_lossy().to_string();
        if let Some((w, h, _)) = self.textures.get(&key) {
            return Ok((*w, *h));
        }
        let img = image::open(path).map_err(|e| crate::StudioError::Validation(e.to_string()))?;
        let rgba = img.to_rgba8();
        let (w, h) = rgba.dimensions();
        self.textures.insert(key, (w, h, rgba.into_raw()));
        Ok((w, h))
    }
}

impl Default for ImageCache {
    fn default() -> Self {
        Self::new()
    }
}
