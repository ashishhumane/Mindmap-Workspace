from hashlib import sha256
from secrets import token_urlsafe

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.main import app as _app
from app.db.database import SessionLocal
from app.models.auth import Role, UserCredential
from app.models.content import Document
from app.repositories.documents import create_document, set_shared
from app.repositories.mindmaps import create_mindmap_row, get_latest_mindmap, save_mindmap_result
from app.routers.auth_router import register_account
from app.schemas.auth_schema import Registration
from app.schemas.documents import DocumentCreate, DocumentFileInfo
from app.schemas.mindmaps import Audience, MindmapNode


LESSONS = (
    ("Light: Reflection and Refraction", 10, "Science", (
        ("Reflection", "The angle of incidence equals the angle of reflection, measured from the normal.", "definition"),
        ("Spherical mirrors", "With signed distances, 1/v + 1/u = 1/f.", "formula"),
        ("Refraction and lenses", "Refraction is bending at a boundary when light changes speed. The thin lens formula is 1/v - 1/u = 1/f. Lens power P = 1/f with f in metres.", "formula"),
        ("Revision", "Draw the normal, label rays, then apply the Cartesian sign convention before substituting.", "check"),
    ), (
        ("Prerequisite check", "Ask students to mark the normal and identify the incident angle.", "prerequisite"),
        ("Lesson sequence", "Demonstrate reflection, trace refraction through a glass block, then compare mirror and lens ray diagrams.", "step"),
        ("Common misconception", "Angles are measured from the normal, not from the surface.", "misconception"),
        ("Discussion check", "Have students calculate the power of a converging lens of focal length +0.5 m and explain the sign.", "check"),
    )),
    ("Life Processes: Nutrition in Plants", 10, "Science", (
        ("Autotrophic nutrition", "Green plants use light energy to make sugars from carbon dioxide and water.", "definition"),
        ("Raw materials", "Roots absorb water and carbon dioxide enters leaves mainly through stomata.", "topic"),
        ("Overall reaction", "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ in the presence of light and chlorophyll.", "formula"),
        ("Revision", "Recall the inputs, the products, and the role of chlorophyll.", "check"),
    ), (
        ("Prerequisite check", "Ask students to identify roots, leaves and stomata.", "prerequisite"),
        ("Lesson sequence", "Trace the inputs, explain light capture, then demonstrate the iodine test for starch.", "step"),
        ("Common misconception", "Soil supplies water and minerals. The carbon in sugars comes from carbon dioxide.", "misconception"),
        ("Discussion check", "Why is a leaf partly covered after the plant is destarched, and what does the uncovered part control for?", "check"),
    )),
    ("Number Systems", 9, "Maths", (
        ("Real numbers", "Real numbers include both rational and irrational numbers.", "definition"),
        ("Rational numbers", "A rational number is p/q for integers p and q with q ≠ 0. Its decimal expansion terminates or eventually repeats.", "formula"),
        ("Irrational numbers", "Examples include √2 and π. Their decimal expansions neither terminate nor eventually repeat.", "topic"),
        ("Revision", "Classify −3, 0.125 and √3, then place them approximately on a number line.", "check"),
    ), (
        ("Prerequisite check", "Ask students to convert a simple fraction to a decimal and place both on a number line.", "prerequisite"),
        ("Lesson sequence", "Build the real-number hierarchy, compare decimal expansions, then construct √2 geometrically.", "step"),
        ("Common misconception", "A nonterminating decimal can be rational if it eventually repeats.", "misconception"),
        ("Discussion check", "Have students explain why 0.333… is rational and why √4 is rational.", "check"),
    )),
)


def ensure_user(db: Session, role: Role) -> int:
    user_id = db.scalar(
        select(UserCredential.user_id).where(UserCredential.role == role)
        .order_by(UserCredential.user_id).limit(1)
    )
    if user_id is not None:
        return user_id
    password = token_urlsafe(18)
    email = f"demo-{role.value}-{token_urlsafe(6).lower()}@example.com"
    account = register_account(
        db, Registration(name=f"Demo {role.value.title()}", email=email, password=password),
        role, grade=10 if role == Role.STUDENT else None,
    )
    print(f"Created demo {role.value} {email} with password {password}")
    return account.id


def seed_demo() -> None:
    with SessionLocal() as db:
        teacher_id = ensure_user(db, Role.TEACHER)
        ensure_user(db, Role.STUDENT)
        for title, grade, subject, student_nodes, teacher_nodes in LESSONS:
            digest = sha256(f"mindcbse-demo:{title}".encode()).hexdigest()
            document_id = db.scalar(select(Document.id).where(
                Document.teacher_id == teacher_id, Document.sha256 == digest,
            ))
            if document_id is None:
                document_id = create_document(
                    db, teacher_id, DocumentCreate(title=title, class_level=grade, subject=subject),
                    DocumentFileInfo(original_filename=f"{title}.txt", stored_path=f"demo/{digest}.txt", sha256=digest),
                )
                set_shared(db, document_id, teacher_id, grade == 10)
            audiences: tuple[Audience, Audience] = ("STUDENT", "TEACHER")
            for audience, nodes in zip(audiences, (student_nodes, teacher_nodes)):
                if get_latest_mindmap(db, document_id, audience) is not None:
                    continue
                tree = MindmapNode.model_validate({
                    "id": "lesson", "title": title, "kind": "topic",
                    "children": [
                        {"id": str(index), "title": heading, "summary": summary, "kind": kind}
                        for index, (heading, summary, kind) in enumerate(nodes, 1)
                    ],
                })
                row = get_latest_mindmap(db, document_id, audience, only_done=False)
                if row is None:
                    create_mindmap_row(db, document_id, audience, prompt_version="demo-v1")
                    row = get_latest_mindmap(db, document_id, audience, only_done=False)
                    assert row is not None
                save_mindmap_result(db, row.id, tree)


if __name__ == "__main__":
    seed_demo()
