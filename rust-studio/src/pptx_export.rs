use std::io::{Cursor, Write};
use zip::write::SimpleFileOptions;
use zip::ZipWriter;
use crate::elements::SlideElement;
use crate::presentation::Presentation;
use crate::StudioResult;

const EMU_PER_PX: i64 = 9525;

pub fn export_pptx_bytes(pres: &Presentation) -> StudioResult<Vec<u8>> {
    let mut buf = Cursor::new(Vec::new());
    {
        let mut zip = ZipWriter::new(&mut buf);
        let opts = SimpleFileOptions::default();

        let cx = (pres.dimensions.width as i64) * EMU_PER_PX;
        let cy = (pres.dimensions.height as i64) * EMU_PER_PX;

        zip.start_file("[Content_Types].xml", opts)?;
        zip.write_all(
            b"<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\
<Types xmlns=\"http://schemas.openxmlformats.org/package/2006/content-types\">\
<Default Extension=\"rels\" ContentType=\"application/vnd.openxmlformats-officedocument.relationships+xml\"/>\
<Default Extension=\"xml\" ContentType=\"application/xml\"/>\
<Override PartName=\"/ppt/presentation.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml\"/>\
</Types>",
        )?;

        zip.start_file("_rels/.rels", opts)?;
        zip.write_all(
            b"<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\
<Relationships xmlns=\"http://schemas.openxmlformats.org/package/2006/relationships\">\
<Relationship Id=\"rId1\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument\" Target=\"ppt/presentation.xml\"/>\
</Relationships>",
        )?;

        let mut sld_ids = String::new();
        let mut pres_rels = String::new();

        for (idx, slide) in pres.slides.iter().enumerate() {
            let num = idx + 1;
            sld_ids.push_str(&format!("<p:sldId id=\"{}\" r:id=\"rId{}\"/>", 256 + idx, num));
            pres_rels.push_str(&format!(
                "<Relationship Id=\"rId{}\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide\" Target=\"slides/slide{}.xml\"/>",
                num, num
            ));

            let mut shapes = String::new();
            for (s_idx, el) in slide.sorted_elements().iter().enumerate() {
                let b = el.base();
                let x = (b.x as i64) * EMU_PER_PX;
                let y = (b.y as i64) * EMU_PER_PX;
                let w = (b.width as i64) * EMU_PER_PX;
                let h = (b.height as i64) * EMU_PER_PX;
                if let SlideElement::Text { text, .. } = el {
                    shapes.push_str(&format!(
                        "<p:sp><p:nvSpPr><p:cNvPr id=\"{}\" name=\"Text {}\"/><p:cNvSpPr txBox=\"1\"/><p:nvPr/></p:nvSpPr>\
<p:spPr><a:xfrm><a:off x=\"{}\" y=\"{}\"/><a:ext cx=\"{}\" cy=\"{}\"/></a:xfrm><a:prstGeom prst=\"rect\"><a:avLst/></a:prstGeom></p:spPr>\
<p:txBody><a:bodyPr/><a:lstStyle/><a:p><a:r><a:t>{}</a:t></a:r></a:p></p:txBody></p:sp>",
                        s_idx + 2, s_idx + 2, x, y, w, h, quick_xml::escape::escape(text)
                    ));
                }
            }

            zip.start_file(format!("ppt/slides/slide{}.xml", num), opts)?;
            zip.write_all(
                format!(
                    "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\
<p:sld xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\" xmlns:r=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships\" xmlns:p=\"http://schemas.openxmlformats.org/presentationml/2006/main\">\
<p:cSld><p:spTree><p:nvGrpSpPr><p:cNvPr id=\"1\" name=\"\"/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr/>{}</p:spTree></p:cSld></p:sld>",
                    shapes
                )
                .as_bytes(),
            )?;
        }

        zip.start_file("ppt/presentation.xml", opts)?;
        zip.write_all(
            format!(
                "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\
<p:presentation xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\" xmlns:r=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships\" xmlns:p=\"http://schemas.openxmlformats.org/presentationml/2006/main\">\
<p:sldIdLst>{}</p:sldIdLst><p:sldSz cx=\"{}\" cy=\"{}\"/></p:presentation>",
                sld_ids, cx, cy
            )
            .as_bytes(),
        )?;

        zip.start_file("ppt/_rels/presentation.xml.rels", opts)?;
        zip.write_all(
            format!(
                "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\
<Relationships xmlns=\"http://schemas.openxmlformats.org/package/2006/relationships\">{}</Relationships>",
                pres_rels
            )
            .as_bytes(),
        )?;

        zip.finish()?;
    }

    Ok(buf.into_inner())
}
