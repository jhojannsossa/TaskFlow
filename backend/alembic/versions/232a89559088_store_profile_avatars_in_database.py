"""store profile avatars in database

Revision ID: 232a89559088
Revises: 65741e18de19
"""

from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


revision: str = "232a89559088"
down_revision: Union[str, Sequence[str], None] = "65741e18de19"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.add_column(
        "users",
        sa.Column(
            "avatar_data",
            sa.LargeBinary(),
            nullable=True,
        ),
    )

    op.add_column(
        "users",
        sa.Column(
            "avatar_content_type",
            sa.String(length=50),
            nullable=True,
        ),
    )


def downgrade() -> None:
    op.drop_column("users", "avatar_content_type")
    op.drop_column("users", "avatar_data")
